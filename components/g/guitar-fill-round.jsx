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
		"content": `<style>.ksscmmg-i {
  fill: currentColor;
  d: path("m19.531 2.348l1.06 1.06h.001v.001l1.06 1.06a.999.999 0 1 1-1.414 1.414l-.354-.353l-2.943 2.943c.765.995 1.269 2.237 1.087 3.509c-.2 1.4-1.186 2.467-2.536 2.853c-.169.049-.434.089-.557.222c-.063.067-.061.217-.061.302q.003.54-.048 1.08a6.6 6.6 0 0 1-.232 1.195a5.9 5.9 0 0 1-1.498 2.462A6.498 6.498 0 0 1 2 15.497a6.5 6.5 0 0 1 1.904-4.593a5.9 5.9 0 0 1 2.462-1.498a6.6 6.6 0 0 1 1.195-.232q.54-.051 1.08-.048c.085 0 .235.002.302-.061c.133-.123.173-.388.222-.557c.386-1.35 1.453-2.336 2.853-2.536c1.272-.182 2.514.322 3.509 1.087l2.943-2.943l-.353-.354a.999.999 0 1 1 1.414-1.414m-7.206 9.341l-.007-.007a.999.999 0 1 0-1.414 1.414l.007.007a1 1 0 0 0 1.414-1.414m-2.552 5.084l-2.546-2.546a1 1 0 0 0-1.414 1.414l2.546 2.546a.999.999 0 1 0 1.414-1.414");
}
</style><path class="ksscmmg-i"/>`,
		"fallback": "coolicons:guitar-fill-round",
	});
}

export default Component;
