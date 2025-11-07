import rehypeDocument from 'rehype-document'
import rehypeFormat from 'rehype-format'
import rehypeStringify from 'rehype-stringify'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import {unified} from 'unified'
import { GoogleGenAI } from "@google/genai";
import fs from "fs"
const apikey = import.meta.env.GEMINI_API_KEY
const ai = new GoogleGenAI({apiKey:apikey});
async function result(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  const result = response.text;
  const processor= unified()
  .use(remarkParse)
  .use(remarkRehype)
  .use(rehypeDocument, {title: '👋🌍'})
  .use(rehypeFormat)
  .use(rehypeStringify)

  const file = (await processor.process(result)).toString()
  return file;
}

export default result;

