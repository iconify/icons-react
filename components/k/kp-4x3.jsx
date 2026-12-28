import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mv96rqb6c.css';
import '../../css/x/x1uj7nbcg.css';
import '../../css/w/wyf1-rb_t.css';
import '../../css/l/lb5rghbvy.css';
import '../../css/n/nifr2zxbh.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mv96rqb6c"/><path class="x1uj7nbcg"/><path class="wyf1-rb_t"/><circle class="lb5rghbvy"/><path class="nifr2zxbh"/>`,
		"fallback": "flag:kp-4x3",
	});
}

export default Component;
