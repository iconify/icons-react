import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z4884gblz.css';
import '../../css/r/r-_4ikqqz.css';
import '../../css/j/je32zo0_r.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="z4884gblz"/><path class="r-_4ikqqz"/><path class="je32zo0_r"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:wanchain-wan",
	});
}

export default Component;
