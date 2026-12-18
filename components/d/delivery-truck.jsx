import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fr_kmybpc.css';
import '../../css/b/bcn0mhx1l.css';
import '../../css/s/ssxvwii7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fr_kmybpc"/><path class="bcn0mhx1l"/><path class="ssxvwii7s"/></g>`,
		"fallback": "biskit:delivery-truck",
	});
}

export default Component;
