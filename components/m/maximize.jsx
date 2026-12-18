import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9h8ow1bt.css';
import '../../css/j/jw803mvzr.css';
import '../../css/f/f1u4icb4b.css';
import '../../css/t/t3_l_obqf.css';
import '../../css/g/g7eo_el-t.css';
import '../../css/z/zfeaaei1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p9h8ow1bt"/><path class="jw803mvzr"/><path class="f1u4icb4b"/><path class="t3_l_obqf"/><path class="g7eo_el-t"/><path class="zfeaaei1w"/></g>`,
		"fallback": "biskit:maximize",
	});
}

export default Component;
