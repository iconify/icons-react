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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.mokjuuh9w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.904 20.096a6.5 6.5 0 0 1 0-9.192a5.9 5.9 0 0 1 2.462-1.498a6.6 6.6 0 0 1 1.195-.232q.54-.051 1.08-.048c.085 0 .235.002.302-.061c.133-.123.173-.388.222-.557c.386-1.35 1.453-2.336 2.853-2.536c1.625-.232 3.146.636 4.26 1.75s1.982 2.635 1.75 4.26c-.2 1.4-1.186 2.467-2.536 2.853c-.169.049-.434.089-.557.222c-.063.067-.061.217-.061.302q.003.54-.048 1.08a6.6 6.6 0 0 1-.232 1.195a5.9 5.9 0 0 1-1.498 2.462a6.5 6.5 0 0 1-9.192 0");
}

.ogterblza {
  d: path("m19.531 2.348l2.121 2.121a.999.999 0 1 1-1.414 1.414l-.354-.353l-3.606 3.606a1 1 0 0 1-1.414-1.414l3.606-3.606l-.353-.354a1 1 0 0 1 1.01-1.66l.011.003a1 1 0 0 1 .393.243m-7.206 9.341a.999.999 0 1 1-1.414 1.414l-.007-.007a1 1 0 0 1 1.414-1.414Zm-2.552 5.084a.999.999 0 1 1-1.414 1.414l-2.546-2.546a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="mokjuuh9w"/><path class="ogterblza"/></g>`,
		"fallback": "coolicons:guitar-bulk-sharp",
	});
}

export default Component;
