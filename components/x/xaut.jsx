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
		"content": `<style>.w_glv5a-w {
  fill: var(--svg-color--d3b25b, #d3b25b);
  fill-rule: evenodd;
  d: path("M6.92 4.8h10.368c.247 0 .476.128.6.336l3.02 5.091a.655.655 0 0 1-.114.812l-8.314 7.968a.707.707 0 0 1-.972 0L3.206 11.05a.656.656 0 0 1-.104-.828l3.229-5.103a.7.7 0 0 1 .59-.32m9.03 2.273V8.5h-2.954v.991c2.074.106 3.63.54 3.642 1.062v1.086c-.012.521-1.568.956-3.642 1.062v2.43h-1.961v-2.43c-2.074-.106-3.63-.54-3.642-1.062v-1.086c.011-.521 1.568-.956 3.642-1.062v-.99H8.082v-1.43zm-3.935 4.883c2.214 0 4.064-.368 4.517-.86c-.384-.415-1.773-.743-3.536-.833V11.3a19 19 0 0 1-1.961 0v-1.037c-1.763.09-3.152.418-3.536.834c.453.49 2.303.859 4.516.859");
}
</style><path clip-rule="evenodd" class="w_glv5a-w"/>`,
		"fallback": "token-branded:xaut",
	});
}

export default Component;
