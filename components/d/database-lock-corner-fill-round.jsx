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
		"content": `<style>.o3kwkvbji {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 12.794 7.743 13 9 13c.887 0 1.777-.1 2.633-.337a1.001 1.001 0 0 1 .534 1.928c-1.809.501-3.872.54-5.709.152c-.855-.181-1.696-.46-2.458-.892V16c0 .536.798 1.024 1.204 1.227C6.34 17.794 7.743 18 9 18q.87.002 1.73-.139a.997.997 0 0 1 1.15.822a1 1 0 0 1-.822 1.15c-2.158.359-4.774.169-6.748-.817c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.343a1 1 0 0 1-2 0V8.851c-2.712 1.537-7.288 1.537-10 0M19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="o3kwkvbji"/>`,
		"fallback": "coolicons:database-lock-corner-fill-round",
	});
}

export default Component;
