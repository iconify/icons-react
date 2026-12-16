import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ewgg1qbfq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.265 26.493c1.061 2.488 2.084 4.11 5.293 4.825M14.391 11.3l1.874 3.638s3.92-2.223 7.735-2.223V6.652M10.214 37.088c-3.537-6.619-2.063-12.111-.337-16.22l-2.425-2.763m0 19.167l2.302-1.097M2.5 27.739l5.55.135m7.722-7.495c-1.49 1.288-1.642 2.93-1.642 2.93c-.783-1.313-.707-5.55-.707-5.55c.682 1.592 2.35 2.62 2.35 2.62");
}

.h2jzj4atv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.348 34.906c-1.188 3.36-.506 6.442-4.598 6.442c0-1.036 1.111-.96 1.111-1.642s-1.145-.657-1.861-.657s-1.861-.025-1.861.657s1.112.606 1.112 1.642c-4.093 0-3.411-3.082-4.599-6.442m13.083-8.413c-1.061 2.488-2.084 4.11-5.293 4.825M33.609 11.3l-1.874 3.638s-3.92-2.223-7.735-2.223V6.652m13.786 30.436c3.537-6.619 2.063-12.111.337-16.22l2.425-2.763m0 19.167l-2.302-1.097m7.254-8.436l-5.55.135m-7.722-7.495c1.49 1.288 1.642 2.93 1.642 2.93c.783-1.313.707-5.55.707-5.55c-.682 1.592-2.35 2.62-2.35 2.62");
}

.r96jp7bol {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.274 27.596c1.566.758 2.324 2.337 2.286 3.827");
}

.zagvqzwbm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.757 37.088c3.89-3.31 5.29-5.694 5.82-1.172c1.314-2.4.96-5.204-.454-7.427c0 0 1.414.48 1.97 3.006c0 0 .96-1.97-.96-5.23c1.534-4.601 1.471-7.226.768-11.27c-.109-.627-.918-.79-1.279-.266c-1.76 2.55-4.693 4.31-4.693 4.31s-2.628-1.14-5.93-1.14s-5.928 1.14-5.928 1.14s-2.934-1.76-4.694-4.31c-.36-.524-1.17-.361-1.279.266c-.703 4.044-.765 6.669.769 11.27c-1.92 3.26-.96 5.23-.96 5.23c.555-2.526 1.97-3.006 1.97-3.006c-1.415 2.223-1.768 5.027-.455 7.427c.531-4.522 1.93-2.138 5.82 1.172");
}
</style><path class="ewgg1qbfq"/><path class="zagvqzwbm"/><path class="h2jzj4atv"/><path class="r96jp7bol"/>`,
		"fallback": "arcticons:dg-lab",
	});
}

export default Component;
