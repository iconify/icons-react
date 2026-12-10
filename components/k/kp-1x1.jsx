import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/knqt3co0x.css';
import '../../css/o/optj-hbwm.css';
import '../../css/p/pgr75pb6w.css';
import '../../css/d/dteo6xpdz.css';
import '../../css/z/zpblc-bfn.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="knqt3co0x"/><path class="optj-hbwm"/><path class="pgr75pb6w"/><circle class="dteo6xpdz"/><path class="zpblc-bfn"/>`,
		"fallback": "flag:kp-1x1",
	});
}

export default Component;
