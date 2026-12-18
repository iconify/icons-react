import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/m/msadezqrf.css';
import '../../css/u/uwzd69bqj.css';
import '../../css/u/utrhacbou.css';
import '../../css/f/fy7bu2ujq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="msadezqrf"/><path class="uwzd69bqj"/><path class="utrhacbou"/><path class="fy7bu2ujq"/></g>`,
		"fallback": "biskit:document-text-2",
	});
}

export default Component;
