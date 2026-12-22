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
		"content": `<style>.s82d41dsg {
  fill: currentColor;
  d: path("m14 10.962l.051.047a3 3 0 0 1 2.7.508l3.647 2.84a2.72 2.72 0 0 1 .685 3.51a2.48 2.48 0 0 1-1.518 1.165a2.5 2.5 0 0 1-1.897-.25l-4.73-2.731l-.066.021a3 3 0 0 1-1.79 2.084l-4.283 1.738a2.72 2.72 0 0 1-3.382-1.161a2.48 2.48 0 0 1-.25-1.897a2.5 2.5 0 0 1 1.165-1.518l4.73-2.731l.014-.068a3 3 0 0 1-.909-2.592l.636-4.579A2.72 2.72 0 0 1 11.5 3a2.5 2.5 0 0 1 1.768.732c.47.47.733 1.104.732 1.768Zm-1 .506a1.996 1.996 0 0 0-2.732.732l-.001.002a2 2 0 0 0 .319 2.412c.64.64 1.63.77 2.414.319v-.001a2 2 0 0 0 .732-2.732l-.001-.002a2 2 0 0 0-.73-.73Z");
}
</style><path class="s82d41dsg"/>`,
		"fallback": "coolicons:propeller-fill-round",
	});
}

export default Component;
