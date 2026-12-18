import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q9bkbyb2f.css';
import '../../css/h/hzs4v9b1y.css';
import '../../css/b/bmho23b5m.css';
import '../../css/f/fbf2_sbwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q9bkbyb2f"/><path class="hzs4v9b1y"/><path class="bmho23b5m"/><path class="fbf2_sbwq"/></g>`,
		"fallback": "kubai-line:perfume",
	});
}

export default Component;
