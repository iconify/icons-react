import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a3d6a_bxa.css';
import '../../css/t/t1cahcc0p.css';
import '../../css/c/csac9jvtl.css';
import '../../css/v/vxuqhab0r.css';
import '../../css/l/lnlcz565b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="a3d6a_bxa"/><path class="t1cahcc0p wm-shine"/><path class="csac9jvtl wm-k"/><path class="vxuqhab0r wm-a"/><path class="lnlcz565b wm-s"/></g>`,
		"fallback": "withicons-kawaii:screen-share-off",
	});
}

export default Component;
