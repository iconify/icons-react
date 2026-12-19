import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/q/qei328bot.css';
import '../../css/g/ggyougttg.css';
import '../../css/n/nht9ksbdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsrhfac5n"/><path class="qei328bot"/><path class="ggyougttg"/><path class="nht9ksbdb"/></g>`,
		"fallback": "fmicon:archive-slash-broken",
	});
}

export default Component;
