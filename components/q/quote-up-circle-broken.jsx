import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a-_y8pblw.css';
import '../../css/s/s-h2-pbvf.css';
import '../../css/r/r2w8wvbcv.css';
import '../../css/s/s_ahojwqg.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a-_y8pblw"/><path class="s-h2-pbvf"/><path class="r2w8wvbcv"/><path class="s_ahojwqg"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:quote-up-circle-broken",
	});
}

export default Component;
