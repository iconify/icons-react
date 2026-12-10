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
		"content": `<style>.o21twpb7p {
  fill: currentColor;
  d: path("M9.665 3.014a1 1 0 0 1 .826.854l2 15a1 1 0 0 1-1.982.264L10.09 16H4.618l-1.724 3.447a1 1 0 0 1-1.789-.894l7.5-15l.084-.139a1 1 0 0 1 .976-.4m5.82 7.129c1.598-.96 3.585-.816 5.006-.026c.722.402 1.358 1.004 1.717 1.79c.367.806.408 1.736.044 2.685l-1.818 4.764a1 1 0 0 1-1.743.23a4.9 4.9 0 0 1-1.96.414a3.23 3.23 0 0 1-3.231-3.23v-.103a3.334 3.334 0 0 1 3.087-3.324l3.897-.29a1.3 1.3 0 0 0-.097-.317c-.146-.32-.438-.631-.869-.87c-.885-.493-2.101-.55-3.003-.009a1.001 1.001 0 0 1-1.03-1.714m1.25 5.194a1.334 1.334 0 0 0-1.235 1.33v.102c0 .68.55 1.23 1.23 1.231c1.234 0 2.333-.78 2.74-1.944l.33-.947zM5.617 14h4.206l-.886-6.643z");
}
</style><path class="o21twpb7p"/>`,
		"fallback": "fluent:text-rich-24-filled",
	});
}

export default Component;
