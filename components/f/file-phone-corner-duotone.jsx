import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a-apbkbgi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.829M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4m-6 4.889c0-.491.398-.889.889-.889h1.333c.443 0 .8.179.89.444l.444 1.334c.068.204-.104.548-.445.889l-.444.444a.63.63 0 0 0 0 .889L17 18.333a.63.63 0 0 0 .889 0l.444-.444c.34-.34.685-.513.89-.445l1.333.445c.265.088.444.446.444.889v1.333a.89.89 0 0 1-.889.889A7.11 7.11 0 0 1 13 13.889");
}

.ft5dv1b6b {
  fill: none;
}

.wv5n-vi_k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16.244 9q-.175 0-.345-.04l-2.313-.546l-1.023.702a1.4 1.4 0 0 1-.338.169a4.7 4.7 0 0 0-1.564.923A4.87 4.87 0 0 0 9 13.945c0 1.074.159 2.143.472 3.171a11 11 0 0 0 1.362 2.903a1 1 0 0 1 .166.551V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6l6 6ZM17 8l-4-4v2a2.003 2.003 0 0 0 2 2Zm-1.778 5c.317 0 .775.103.889.444l.445 1.334c.095.29-.255.699-.445.889l-.444.444a.63.63 0 0 0 0 .889L17 18.333a.63.63 0 0 0 .889 0l.444-.444c.19-.19.599-.54.889-.445l1.334.445c.341.114.444.572.444.889v1.333a.9.9 0 0 1-.26.629a.9.9 0 0 1-.629.26A7.11 7.11 0 0 1 13 13.889c0-.236.094-.462.26-.629a.9.9 0 0 1 .629-.26Z");
}
</style><g class="ft5dv1b6b"><path class="wv5n-vi_k"/><path class="a-apbkbgi"/></g>`,
		"fallback": "coolicons:file-phone-corner-duotone",
	});
}

export default Component;
