import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/x67vfhbls.css';
import '../../css/r/rle70ub4k.css';
import '../../css/d/dnq-iqi8n.css';
import '../../css/a/ahqzbebxn.css';
import '../../css/z/zfmhkbh7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="x67vfhbls"/><path class="rle70ub4k"/><path class="dnq-iqi8n"/><path class="ahqzbebxn"/><path class="zfmhkbh7w"/></g>`,
		"fallback": "biskit:briefcase",
	});
}

export default Component;
