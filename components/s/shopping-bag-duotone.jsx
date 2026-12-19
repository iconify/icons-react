import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rqtr00biy.css';
import '../../css/w/wtfbqjare.css';
import '../../css/m/mzyfti5kn.css';
import '../../css/b/b3vwznbcf.css';
import '../../css/i/i3ytmib2i.css';
import '../../css/w/whdrvopbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rqtr00biy"/><path class="wtfbqjare"/><path class="mzyfti5kn"/></g><path class="b3vwznbcf"/><path class="i3ytmib2i"/><path class="whdrvopbo"/></g>`,
		"fallback": "fmicon:shopping-bag-duotone",
	});
}

export default Component;
