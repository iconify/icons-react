import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a-_y8pblw.css';
import '../../css/x/xt5ibu-mv.css';
import '../../css/r/r2w8wvbcv.css';
import '../../css/e/e85mrvb0l.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a-_y8pblw"/><path class="xt5ibu-mv"/><path class="r2w8wvbcv"/><path class="e85mrvb0l"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:quote-up-circle",
	});
}

export default Component;
