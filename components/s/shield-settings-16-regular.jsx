import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ca6q16_9s {
  fill: currentColor;
  d: path("M9.07 6.746a2 2 0 0 0 2.91.001l.324-.344c.297.14.577.316.835.519l-.126.422a2 2 0 0 0 1.456 2.518l.348.083a4.7 4.7 0 0 1 .011 1.017l-.46.118a2 2 0 0 0-1.431 2.478l.156.556q-.383.294-.822.497l-.337-.357a2 2 0 0 0-2.91-.002l-.325.345a4.3 4.3 0 0 1-.835-.519l.126-.423a2 2 0 0 0-1.456-2.518l-.35-.083a4.7 4.7 0 0 1-.01-1.016l.462-.118a2 2 0 0 0 1.43-2.478l-.156-.557q.383-.294.822-.497zM7.714 1.09c.17-.12.4-.12.57 0c2.366 1.655 5.24 2.058 5.284 2.06c.25.03.431.25.431.5v2.607a5.5 5.5 0 0 0-.991-.652V4.07c-.901-.17-3.043-.69-5.004-1.97C6.043 3.38 3.902 3.9 3 4.07V8c0 2.053 1.152 3.51 2.366 4.477c.303.785.78 1.484 1.386 2.047C5.053 13.71 2 11.731 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06M10.5 9.5a1 1 0 1 0 0 2a1 1 0 0 0 0-2");
}
</style><path class="ca6q16_9s"/>`,
		"fallback": "fluent:shield-settings-16-regular",
	});
}

export default Component;
