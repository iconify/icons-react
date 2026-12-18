import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/polf18b8w.css';
import '../../css/q/q1xg6ubmh.css';
import '../../css/a/awmgyrtdl.css';
import '../../css/y/yq1z683dn.css';
import '../../css/l/lvrx9lrpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="polf18b8w"/><path class="q1xg6ubmh"/><path class="awmgyrtdl"/><path class="yq1z683dn"/><path class="lvrx9lrpp"/></g>`,
		"fallback": "biskit:routing",
	});
}

export default Component;
