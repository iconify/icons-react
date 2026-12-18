import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-env-28y.css';
import '../../css/r/r2biai6bn.css';
import '../../css/p/pgo29ob3e.css';
import '../../css/a/am1jwqbuj.css';
import '../../css/r/rm8zktbxw.css';
import '../../css/y/y2e_omw0a.css';
import '../../css/x/x2u48p8xz.css';
import '../../css/k/kvhm6_bun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-env-28y"/><path class="r2biai6bn"/><path class="pgo29ob3e"/><path class="am1jwqbuj"/><path class="rm8zktbxw"/><path class="y2e_omw0a"/><path class="x2u48p8xz"/><path class="kvhm6_bun"/>`,
		"fallback": "pikaicons:slack-solid",
	});
}

export default Component;
