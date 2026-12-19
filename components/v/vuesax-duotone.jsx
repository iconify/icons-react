import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/np3ku4bax.css';
import '../../css/r/rq7tj6bfo.css';
import '../../css/i/i604jipkc.css';
import '../../css/u/ugyr84bzg.css';
import '../../css/z/zqsav4c4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="np3ku4bax"/><path class="rq7tj6bfo"/></g><path class="i604jipkc"/><path class="ugyr84bzg"/><path class="zqsav4c4a"/></g>`,
		"fallback": "fmicon:vuesax-duotone",
	});
}

export default Component;
