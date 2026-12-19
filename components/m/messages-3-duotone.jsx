import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lzj7dtfbe.css';
import '../../css/h/hf9qw3bvj.css';
import '../../css/p/pazhzhbqs.css';
import '../../css/x/xr86drboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lzj7dtfbe"/><path class="hf9qw3bvj"/></g><path class="pazhzhbqs"/><path class="xr86drboc"/></g>`,
		"fallback": "fmicon:messages-3-duotone",
	});
}

export default Component;
