import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bqd4aleqz.css';
import '../../css/u/uc9sf-bom.css';
import '../../css/g/g3ht8knnd.css';
import '../../css/s/stxefp_aa.css';
import '../../css/x/xxh2m3bpv.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/t/twzqi_bfd.css';
import '../../css/k/k5t1os-zc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bqd4aleqz"/><path class="uc9sf-bom"/><path class="g3ht8knnd"/><path class="stxefp_aa"/><path class="xxh2m3bpv"/><path class="zpqeanbke"/><path class="qglsdwbfm"/><path class="vasg4w-gm"/><path class="twzqi_bfd"/><path class="k5t1os-zc"/></g>`,
		"fallback": "kineticons:list-x-duotone",
	});
}

export default Component;
