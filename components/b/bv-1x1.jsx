import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e83slycgy.css';
import '../../css/d/dxcl0tb7m.css';
import '../../css/i/iufaf7g1w.css';
import '../../css/w/wt4lb2bgs.css';
import '../../css/a/aobv25n5o.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e83slycgy"/><path class="dxcl0tb7m"/><path class="iufaf7g1w"/><path class="wt4lb2bgs"/><path class="aobv25n5o"/>`,
		"fallback": "flag:bv-1x1",
	});
}

export default Component;
