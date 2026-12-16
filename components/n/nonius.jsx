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
		"content": `<style>.ajwinibqe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.343 21.574H40.17c.596 0 1.08.577 1.08 1.288v8.68c0 .711-.484 1.288-1.08 1.288H12.343c-.596 0-1.08-.577-1.08-1.288v-8.68c0-.711.484-1.288 1.08-1.288M7.522 15.53v6.044m2.987-3.401v3.401m3.005-3.401v3.401m3.007-3.401v3.401m3.013-3.401v3.401m5.986-3.401v3.401m3.004-3.401v3.401m2.989-3.401v3.401m3.007-3.401v3.401m5.999-3.401v3.401m-2.998-6.044v6.044M14.434 26.01v-4.436M27.93 26.01v-4.436m-10.82 2.925v-2.925m2.729 2.925v-2.925m5.39 2.925v-2.925m5.396 2.925v-2.925m2.699 2.925v-2.925m2.699 2.925v-2.925m2.701 2.925v-2.925m-16.534-10.6l-1.123 2.251a.48.48 0 0 0 .428.694h2.097a.48.48 0 0 0 .428-.694l-1.122-2.251a.398.398 0 0 0-.709 0");
}

.lcym7fbij {
  width: 39px;
  height: 12.75px;
  x: 4.5px;
  y: 8.824px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.288px;
  ry: 1.288px;
}

.s7m6oz41g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.495 25.324a.48.48 0 0 0-.428.694l1.122 2.251c.145.29.564.29.709 0l1.122-2.251a.48.48 0 0 0-.428-.694zm-1.256 13.852h4.557l-2.286-3.353zm2.278-13.852V13.919");
}
</style><rect class="lcym7fbij"/><path class="ajwinibqe"/><path class="s7m6oz41g"/>`,
		"fallback": "arcticons:nonius",
	});
}

export default Component;
