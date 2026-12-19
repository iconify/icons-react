import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vgr2zeb6e.css';
import '../../css/b/b7v2d8v3h.css';
import '../../css/s/s37y-5qao.css';
import '../../css/m/md5dwfmax.css';
import '../../css/s/shus5ubbj.css';
import '../../css/x/xop619bww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vgr2zeb6e"/><path class="b7v2d8v3h"/><path class="s37y-5qao"/><path class="md5dwfmax"/><path class="shus5ubbj"/><path class="xop619bww"/></g>`,
		"fallback": "fmicon:maximize-4-broken",
	});
}

export default Component;
