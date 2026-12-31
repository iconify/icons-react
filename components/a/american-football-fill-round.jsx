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
		"content": `<style>.f0lb9ub9i {
  fill: currentColor;
  d: path("M14.414 2H18a4 4 0 0 1 4 4v3.586ZM2.2 11.797A12.02 12.02 0 0 1 11.797 2.2a1 1 0 0 0 .082.093l9.828 9.828q.044.044.093.082a12.02 12.02 0 0 1-9.597 9.597a1 1 0 0 0-.082-.093l-9.828-9.828a1 1 0 0 0-.093-.082m9.886-1.297L10.5 12.086l-.793-.793a.999.999 0 1 0-1.414 1.414l.793.793l-.793.793a.999.999 0 1 0 1.414 1.414l.793-.793l.793.793a.999.999 0 1 0 1.414-1.414l-.793-.793l1.586-1.586l.793.793a.999.999 0 1 0 1.414-1.414l-.793-.793l.793-.793a.999.999 0 1 0-1.414-1.414l-.793.793l-.793-.793a.999.999 0 1 0-1.414 1.414ZM4 16.414L9.586 22H6a4 4 0 0 1-4-4v-3.586Z");
}
</style><path class="f0lb9ub9i"/>`,
		"fallback": "coolicons:american-football-fill-round",
	});
}

export default Component;
