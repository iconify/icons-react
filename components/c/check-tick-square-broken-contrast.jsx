import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eauapfbfe.css';
import '../../css/f/fg3rcjxvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eauapfbfe"/><path class="fg3rcjxvy"/>`,
		"fallback": "pikaicons:check-tick-square-broken-contrast",
	});
}

export default Component;
