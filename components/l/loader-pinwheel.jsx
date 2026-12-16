import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/njztkub5k.css';
import '../../css/l/ljf2k-bkg.css';
import '../../css/t/ti71bdb_i.css';
import '../../css/w/wxkc0mi7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="njztkub5k wm-shadow"/><path class="ljf2k-bkg wm-shadow"/><path class="ti71bdb_i"/><path class="wxkc0mi7w"/></g>`,
		"fallback": "withicons-brutal:loader-pinwheel",
	});
}

export default Component;
