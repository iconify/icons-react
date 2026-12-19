import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bpm5zybmy.css';
import '../../css/s/sp1bhrs3k.css';
import '../../css/s/s4zpoiguq.css';
import '../../css/z/zho81q70n.css';
import '../../css/b/bizbd8b-k.css';
import '../../css/z/zrxcc59sn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bpm5zybmy"/><path class="sp1bhrs3k"/><path class="s4zpoiguq"/><path class="zho81q70n"/><path class="bizbd8b-k"/><path class="zrxcc59sn"/></g>`,
		"fallback": "fmicon:setting-5-bulk",
	});
}

export default Component;
