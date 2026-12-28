import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eu_afbskh.css';
import '../../css/x/xcpu1hbys.css';
import '../../css/c/cx6hn8bpj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eu_afbskh"/><path class="xcpu1hbys"/><path class="cx6hn8bpj"/>`,
		"fallback": "flag:tk-1x1",
	});
}

export default Component;
