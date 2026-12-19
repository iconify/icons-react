import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uf8g7wprl.css';
import '../../css/f/f07z84huc.css';
import '../../css/m/mck8gmbcf.css';
import '../../css/i/i6rwitbtt.css';
import '../../css/z/zyembr6pq.css';
import '../../css/w/wriosrpuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uf8g7wprl"/><path class="f07z84huc"/><path class="mck8gmbcf"/></g><path class="i6rwitbtt"/><path class="zyembr6pq"/><path class="wriosrpuh"/></g>`,
		"fallback": "fmicon:triangle-duotone",
	});
}

export default Component;
