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

.e2ojs6dnc {
  d: path("M1.8522 5.8081L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002L22.1478 5.8081L17 8.382L12.4472 6.1056C12.3084 6.0361 12.1552 6 12 6C11.8448 6 11.6916 6.0361 11.5528 6.1056L7 8.382ZM12 13.118L14.7639 14.5L12 15.882L9.2361 14.5Z");
}

.o3wpbpbpf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 23L1.5638 18.0521C1.219 17.885 1 17.5355 1 17.1523L1 7.618L6 10.118L6 14.5C6 14.8788 6.214 15.225 6.5528 15.3944L11 17.618ZM13 23L22.4362 18.0521C22.781 17.885 23 17.5355 23 17.1523L23 7.618L18 10.118L18 14.5C18 14.8788 17.786 15.225 17.4472 15.3944L13 17.618ZM13 8.618L16 10.118L16 12.882L13 11.382ZM11 8.618L11 11.382L8 12.882L8 10.118Z");
}
</style><g class="cuyn6tgcc"><path class="o3wpbpbpf"/><path class="e2ojs6dnc"/></g>`,
		"fallback": "keyline-icons:box-cutaway-sharp-duotone",
	});
}

export default Component;
