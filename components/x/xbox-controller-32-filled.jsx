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
		"content": `<style>.y9pdxkbzg {
  fill: currentColor;
  d: path("M19.168 5.041a4 4 0 0 1 2.769-.475l1.943.372a4 4 0 0 1 2.805 2.103c2.238 4.38 3.917 7.932 4.542 10.944c.644 3.103.184 5.722-1.885 8.105c-1.167 1.343-3.117 1.087-4.153-.086a386 386 0 0 1-3.461-3.988a3.01 3.01 0 0 0-2.285-1.053h-6.886c-.877 0-1.712.385-2.285 1.053a387 387 0 0 1-3.465 3.991c-1.037 1.173-2.985 1.428-4.151.085C.586 23.71.126 21.09.77 17.987c.625-3.012 2.304-6.564 4.542-10.945A4 4 0 0 1 8.118 4.94l1.942-.371a4 4 0 0 1 2.77.474l.872.511c.459.268.982.409 1.513.41h1.563c.532 0 1.054-.142 1.514-.41zm-3.164 4.96a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3");
}
</style><path class="y9pdxkbzg"/>`,
		"fallback": "fluent:xbox-controller-32-filled",
	});
}

export default Component;
