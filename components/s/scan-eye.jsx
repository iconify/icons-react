import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bfc7-z6xy.css';
import '../../css/g/gn2c61bkj.css';
import '../../css/u/ufwo7fbjo.css';
import '../../css/b/bzih-_9ef.css';
import '../../css/r/rhjzvcbbq.css';
import '../../css/b/bk4jwabmz.css';
import '../../css/e/eb5ah1r2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bfc7-z6xy"/><path class="gn2c61bkj"/><path class="ufwo7fbjo"/><path class="bzih-_9ef"/><path class="rhjzvcbbq"/><path class="bk4jwabmz"/><path class="eb5ah1r2g"/></g>`,
		"fallback": "matita:scan-eye",
	});
}

export default Component;
