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

.ifohv2btt {
  d: path("M17.45 8.276A7.001 7.001 0 1 0 11 18a1 1 0 0 1 0 2a8.9 8.9 0 0 1-3.504-.708a8.9 8.9 0 0 1-2.86-1.928a9 9 0 0 1-.002-12.726a9.01 9.01 0 0 1 9.87-1.93A8.99 8.99 0 0 1 20 11a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724M12 10h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0Zm2.236 4.832A3 3 0 1 1 17 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 16 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M17.01 20a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Z");
}

.rslng--7c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.208 17.112l.588 1.469a.997.997 0 0 1-.82 1.366a9 9 0 0 1-2.68-.109a8.99 8.99 0 0 1-7.124-7.084a9 9 0 0 1 .503-5.174A8.99 8.99 0 0 1 11.029 2a9.01 9.01 0 0 1 8.318 5.633a9 9 0 0 1 .621 2.61a1.002 1.002 0 0 1-1.324 1.029a5 5 0 0 0-6.254 2.778a4.8 4.8 0 0 0-.39 1.884c0 .424.048.782.208 1.178");
}
</style><g class="cuyn6tgcc"><path class="rslng--7c"/><path class="ifohv2btt"/></g>`,
		"fallback": "coolicons:clock-help-bulk-sharp",
	});
}

export default Component;
