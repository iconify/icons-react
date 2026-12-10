import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":28,"height":28};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.jjazoj23v {
  fill: currentColor;
  d: path("M21.5 14a3 3 0 0 1 3 3v1h.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h.5v-1a3 3 0 0 1 3-3M13.61 2.11c.24-.15.54-.15.78 0c5.24 3.2 9.39 3.64 9.43 3.64c.38.04.68.36.68.75V14q0 .175-.007.349A4 4 0 0 0 23 13.292V7.149c-1.4-.24-4.83-1.05-9-3.52C9.83 6.1 6.4 6.9 5 7.15V14c0 6.9 7.59 9.95 9 10.46c.21-.076.559-.212 1-.405V25q.002.34.074.658c-.476.188-.787.29-.854.312a.83.83 0 0 1-.44 0C13.36 25.84 3.5 22.68 3.5 14V6.5c0-.39.29-.71.68-.75c.04 0 4.19-.44 9.43-3.64M21.5 21a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3m0-5.5A1.5 1.5 0 0 0 20 17v1h3v-1a1.5 1.5 0 0 0-1.5-1.5");
}
</style><path class="jjazoj23v"/>`,
		"fallback": "fluent:shield-video-28-regular",
	});
}

export default Component;
