import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/afa0koy8u.css';
import '../../css/x/x2w0y-gqw.css';
import '../../css/c/cj-iujbqd.css';
import '../../css/o/olnljib5l.css';
import '../../css/o/ohrh9bc8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="afa0koy8u"/><path class="x2w0y-gqw"/><path class="cj-iujbqd"/><path class="olnljib5l"/><path class="ohrh9bc8g"/></g>`,
		"fallback": "fmicon:cards-twotone",
	});
}

export default Component;
