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
		"content": `<style>.amni8cbwu {
  fill: var(--svg-color--e60012, #e60012);
  d: path("M14.315 23.965a1.723 1.723 0 1 0 3.28 1.05L22.997 8.16a1.723 1.723 0 1 0-3.28-1.05zm.68-12.684a2.744 2.744 0 0 0 2.782-2.708a2.744 2.744 0 1 0-5.488-.075a2.745 2.745 0 0 0 2.706 2.783m12.113 0a2.746 2.746 0 1 0 .072-5.491a2.746 2.746 0 0 0-.072 5.491M12.94 17.675a2.746 2.746 0 1 0 .072-5.491a2.746 2.746 0 0 0-.072 5.49m12.186-5.489a2.747 2.747 0 1 0 2.71 2.783a2.747 2.747 0 0 0-2.71-2.783M2.203 23.842a1.723 1.723 0 1 0 3.28 1.05l5.402-16.855a1.722 1.722 0 0 0-3.28-1.049z");
}
</style><path class="amni8cbwu"/>`,
		"fallback": "vscode-icons:file-type-nes",
	});
}

export default Component;
