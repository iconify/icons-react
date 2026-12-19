import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/acwlcsu8f.css';
import '../../css/b/b-0m2qb2p.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="acwlcsu8f"/><path class="b-0m2qb2p"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:arrow-up-3-broken",
	});
}

export default Component;
