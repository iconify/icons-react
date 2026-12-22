import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bnndg6kto {
  fill: currentColor;
  d: path("M2 3a1 1 0 0 1 2 0v1h11a5 5 0 0 1 5 5v3h1a1 1 0 0 1 0 2H11a1 1 0 0 1 0-2h1v-2H4v1a1 1 0 0 1-2 0Zm2 17a1.3 1.3 0 0 0 .673-.17c.222-.134.437-.355.62-.537q.208-.212.428-.41C6.376 18.305 7.111 18 8 18s1.624.305 2.279.883q.22.198.428.41c.183.182.398.403.62.537A1.3 1.3 0 0 0 12 20a1.3 1.3 0 0 0 .673-.17c.222-.134.437-.355.62-.537c.14-.14.28-.279.428-.41c.655-.578 1.39-.883 2.279-.883s1.624.305 2.279.883q.22.198.428.41c.183.182.398.403.62.537A1.3 1.3 0 0 0 20 20a1 1 0 0 1 0 2c-.889 0-1.624-.305-2.279-.883a10 10 0 0 1-.428-.41c-.183-.182-.398-.403-.62-.537A1.3 1.3 0 0 0 16 20a1.3 1.3 0 0 0-.673.17c-.222.134-.437.355-.62.537c-.14.14-.28.279-.428.41c-.655.578-1.39.883-2.279.883s-1.624-.305-2.279-.883a10 10 0 0 1-.428-.41c-.183-.182-.398-.403-.62-.537A1.3 1.3 0 0 0 8 20a1.3 1.3 0 0 0-.673.17c-.222.134-.437.355-.62.537q-.208.212-.428.41C5.624 21.695 4.889 22 4 22a1 1 0 0 1 0-2");
}
</style><path class="bnndg6kto"/>`,
		"fallback": "coolicons:waste-water-fill-round",
	});
}

export default Component;
