import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/s/sva1m0jvc.css';
import '../../css/c/c_qic1b0e.css';
import '../../css/x/xypw63bkv.css';
import '../../css/v/vjd6jt96g.css';
import '../../css/r/rniv4u9qv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adm5quhcn"/><path class="sva1m0jvc"/><path class="c_qic1b0e"/><path class="xypw63bkv"/><path class="vjd6jt96g"/><path class="rniv4u9qv"/></g>`,
		"fallback": "biskit:cube-clock",
	});
}

export default Component;
