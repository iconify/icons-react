import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l5y3qehpz.css';
import '../../css/o/o-99zybwe.css';
import '../../css/h/har2w3mkv.css';
import '../../css/g/g6jjwho2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l5y3qehpz"/><path class="o-99zybwe"/><path class="l5y3qehpz"/><path class="o-99zybwe"/><path class="har2w3mkv"/><path class="g6jjwho2g"/></g>`,
		"fallback": "kineticons:footprints-duotone",
	});
}

export default Component;
