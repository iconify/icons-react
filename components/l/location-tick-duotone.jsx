import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b5k49ex5i.css';
import '../../css/p/ppqzyabas.css';
import '../../css/h/h_izbqb6c.css';
import '../../css/q/qowvpqbny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b5k49ex5i"/><path class="ppqzyabas"/></g><path class="h_izbqb6c"/><path class="qowvpqbny"/></g>`,
		"fallback": "fmicon:location-tick-duotone",
	});
}

export default Component;
