import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cdzrnhbmw {
  fill: var(--svg-color--376c46, #376c46);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.i2pf_2b6e {
  fill: var(--svg-color--fff, #fff);
  d: path("M.46.56h151v88H.46z");
}

.o_k_vqbqk {
  fill: var(--svg-color--34a853, #34a853);
  d: path("m151.02 85.22l-.15-.92a76 76 0 0 0-7.54-22.6a77 77 0 0 0-5.51-8.99a76 76 0 0 0-8.33-9.8a76 76 0 0 0-13.4-10.63l.1-.15l4.56-7.9l4.47-7.7l3.21-5.55q.38-.66.6-1.35a7 7 0 0 0-.65-5.7a7 7 0 0 0-2.4-2.4a7 7 0 0 0-2.96-.95a7 7 0 0 0-2.37.2a7 7 0 0 0-4.22 3.23l-3.21 5.54l-4.47 7.71l-4.57 7.9l-.5.86l-.7-.27a76 76 0 0 0-27.03-4.96h-.78A76 76 0 0 0 50.97 25q-1.31.46-2.6.97l-.47-.8l-4.58-7.9l-4.47-7.72l-3.2-5.54a6.9 6.9 0 0 0-6.6-3.43a7 7 0 0 0-2.95.95a7 7 0 0 0-3.16 4.18a7 7 0 0 0 .7 5.27l3.21 5.54l4.47 7.72l4.57 7.9l.04.06A76 76 0 0 0 22.4 42.91a77 77 0 0 0-8.32 9.81a75 75 0 0 0-5.51 9a76 76 0 0 0-7.55 22.6a76 76 0 0 0-.58 4.24h151a77 77 0 0 0-.43-3.33z");
}

.qz1o99dze {
  fill: var(--svg-color--376c46, #376c46);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.vj9ru_96d {
  fill: var(--svg-color--202124, #202124);
  d: path("M115.22 67.66c3.02-2 3.46-6.66.98-10.4c-2.48-3.73-6.94-5.12-9.96-3.1c-3.02 2-3.46 6.66-.98 10.4c2.48 3.72 6.94 5.12 9.96 3.1m-68.46-3.1c2.48-3.73 2.04-8.38-.98-10.4c-3.03-2-7.48-.62-9.96 3.12s-2.04 8.38.98 10.4s7.48.62 9.96-3.12");
}
</style><path class="cdzrnhbmw"/><path class="qz1o99dze"/><g clip-path="url(#SVG7Ae0boWV)" transform="translate(9.94 18.25)scale(.13246)"><path class="o_k_vqbqk"/><path class="vj9ru_96d"/></g><defs><clipPath id="SVG7Ae0boWV"><path class="i2pf_2b6e"/></clipPath></defs>`,
		"fallback": "vscode-icons:folder-type-android-opened",
	});
}

export default Component;
