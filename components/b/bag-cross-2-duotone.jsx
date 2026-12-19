import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/j31vdnbrc.css';
import '../../css/r/r3_gzsbgd.css';
import '../../css/m/mi3bcfbed.css';
import '../../css/n/nip_k5zzq.css';
import '../../css/e/et3m6tbqv.css';
import '../../css/s/sv9y16b0x.css';
import '../../css/l/lko4dhb4w.css';
import '../../css/d/db2krm6pe.css';
import '../../css/a/a0j0ieb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="j31vdnbrc"/><path class="r3_gzsbgd"/><path class="mi3bcfbed"/><path class="nip_k5zzq"/></g><path class="et3m6tbqv"/><path class="sv9y16b0x"/><path class="lko4dhb4w"/><path class="db2krm6pe"/><path class="a0j0ieb4g"/></g>`,
		"fallback": "fmicon:bag-cross-2-duotone",
	});
}

export default Component;
