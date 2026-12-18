import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yeafwinwz.css';
import '../../css/u/urm7d4bsm.css';
import '../../css/c/crv3xibrl.css';
import '../../css/c/cq2fsmb7y.css';
import '../../css/z/zl9x75t5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yeafwinwz"/><path class="urm7d4bsm"/><path class="crv3xibrl"/><path class="cq2fsmb7y"/><path class="zl9x75t5x"/>`,
		"fallback": "pikaicons:globe-solid",
	});
}

export default Component;
