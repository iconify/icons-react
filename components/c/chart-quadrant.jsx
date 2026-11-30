import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xj36e1b2z.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/i/iwbb7ybao.css';
import '../../css/y/ypqgv0ppd.css';
import '../../css/u/udttycbrx.css';
import '../../css/w/wfnfnulfx.css';
import '../../css/x/xc65j5c7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xj36e1b2z"/><path class="ae-e09b3w"/><path class="iwbb7ybao"/><path class="ypqgv0ppd"/><path class="udttycbrx"/><path class="wfnfnulfx"/><path class="xc65j5c7r"/></g>`,
		"fallback": "kineticons:chart-quadrant",
	});
}

export default Component;
