import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3md68bam.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/f/f2l1vyswe.css';
import '../../css/g/g7ttvpbqj.css';
import '../../css/b/bmkgzdbre.css';
import '../../css/d/dh_4hyelt.css';
import '../../css/w/w0hs-5zqo.css';
import '../../css/a/abbjyb84q.css';
import '../../css/z/zhsr8469k.css';
import '../../css/e/exiyqyb5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p3md68bam"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="f2l1vyswe"/><path class="g7ttvpbqj"/><path class="bmkgzdbre"/><path class="dh_4hyelt"/><path class="w0hs-5zqo"/><path class="abbjyb84q"/><path class="zhsr8469k"/><path class="exiyqyb5d"/></g>`,
		"fallback": "fmicon:bitcoin-card-broken",
	});
}

export default Component;
