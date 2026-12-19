import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bm50d4suk.css';
import '../../css/p/p0wnzob7s.css';
import '../../css/x/xcoxr1bib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bm50d4suk"/><path class="p0wnzob7s"/><path class="xcoxr1bib"/></g>`,
		"fallback": "fmicon:align-top-twotone",
	});
}

export default Component;
