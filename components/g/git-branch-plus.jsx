import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k8dd5nevq.css';
import '../../css/h/helgxub0j.css';
import '../../css/i/ivbaekbzv.css';
import '../../css/l/l9ad09vef.css';
import '../../css/p/pc-cc1goq.css';
import '../../css/l/l9tvcbcdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k8dd5nevq"/><path class="helgxub0j"/><path class="ivbaekbzv"/><path class="l9ad09vef"/><path class="pc-cc1goq"/><path class="l9tvcbcdp"/></g>`,
		"fallback": "matita:git-branch-plus",
	});
}

export default Component;
