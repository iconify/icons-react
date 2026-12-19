import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/azga8nbvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="azga8nbvl"/>`,
		"fallback": "qingicon:shader-effect-2",
	});
}

export default Component;
