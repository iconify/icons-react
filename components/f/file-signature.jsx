import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pj48hdbom.css';
import '../../css/n/nha387eti.css';
import '../../css/w/wod7r1bgn.css';
import '../../css/z/zithtybbn.css';
import '../../css/k/kbig18bbt.css';
import '../../css/o/ol_aaybku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pj48hdbom wm-k"/><path class="nha387eti wm-deco"/><path class="wm-k wod7r1bgn"/><path class="wm-k zithtybbn"/><path class="kbig18bbt wm-shadow"/><path class="ol_aaybku wm-shine"/></g>`,
		"fallback": "withicons-valentine:file-signature",
	});
}

export default Component;
