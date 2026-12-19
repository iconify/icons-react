import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/m/mhlp2u3wx.css';
import '../../css/b/boxcdsbmb.css';
import '../../css/x/x6ciffbos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="mhlp2u3wx"/><path class="boxcdsbmb"/><path class="x6ciffbos"/></g>`,
		"fallback": "fmicon:zoom-broken",
	});
}

export default Component;
