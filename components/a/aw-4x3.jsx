import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e-9k9pbrf.css';
import '../../css/v/vtwvhibkv.css';
import '../../css/e/e8keyhe8b.css';
import '../../css/g/gpptmnb4p.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e-9k9pbrf"/><path class="vtwvhibkv"/><path class="e8keyhe8b"/><path class="gpptmnb4p"/>`,
		"fallback": "flag:aw-4x3",
	});
}

export default Component;
