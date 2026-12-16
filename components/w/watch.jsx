import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l-160pqjr.css';
import '../../css/b/bsk31zz7y.css';
import '../../css/w/wq-afwbur.css';
import '../../css/k/k10tpofks.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="l-160pqjr"/><path class="bsk31zz7y wm-shine"/><path class="wm-k wq-afwbur"/><path class="k10tpofks wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:watch",
	});
}

export default Component;
